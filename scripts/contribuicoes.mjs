import { execFileSync } from 'node:child_process';

const repo = 'PHnsilva/ArceusLab-Coliseu';
const gh = process.env.GH_COMMAND || 'gh';
function api(endpoint, paginate = false) {
  const args = ['api', endpoint, ...(paginate ? ['--paginate', '--slurp'] : [])];
  try {
    const result = JSON.parse(execFileSync(gh, args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }));
    return paginate ? result.flat() : result;
  } catch {
    throw new Error('Não foi possível consultar o GitHub. Verifique a instalação e a autenticação do GitHub CLI.');
  }
}

try {
  const branch = api(`repos/${repo}`).default_branch;
  const people = new Map();
  function count(login, field) {
    if (!login) return;
    if (!people.has(login)) people.set(login, { login, commits: 0, prs_abertos: 0, prs_integrados: 0, issues_criadas: 0, revisoes: 0 });
    people.get(login)[field]++;
  }
  for (const commit of api(`repos/${repo}/commits?sha=${encodeURIComponent(branch)}&per_page=100`, true))
    count(commit.author?.login, 'commits');
  const pulls = api(`repos/${repo}/pulls?state=all&per_page=100`, true);
  for (const pr of pulls) {
    count(pr.user?.login, 'prs_abertos');
    if (pr.merged_at) count(pr.user?.login, 'prs_integrados');
    for (const review of api(`repos/${repo}/pulls/${pr.number}/reviews?per_page=100`, true))
      if (review.submitted_at) count(review.user?.login, 'revisoes');
  }
  for (const issue of api(`repos/${repo}/issues?state=all&per_page=100`, true))
    if (!issue.pull_request) count(issue.user?.login, 'issues_criadas');
  console.log(`Repositório ${repo} · commits na branch ${branch}`);
  console.table([...people.values()].sort((a, b) => b.commits - a.commits || a.login.localeCompare(b.login)));
  console.log('Contagens acumuladas. Revisões incluem cada envio de revisão. Commits sem conta GitHub associada não entram na contagem.');
  console.log('Os números não medem qualidade, esforço ou desempenho individual.');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
