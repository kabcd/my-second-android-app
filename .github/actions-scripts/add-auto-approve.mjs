const setOutput = require('@actions/core');
const { context, getOctokit } = require('@actions/github');

const octokit = getOctokit(process.env.GITHUB_TOKEN);

main();

async function main() {
  const {
    repo: { owner, repo },
    payload: { number },
  } = context;

 setOutput("owner", `#${owner}`);
 setOutput("repo", `#${repo}`);
 setOutput("number", `#${number}`);

  await octokit.pulls.createReview({
    owner: owner,
    repo: repo,
    pull_number: number,
    event: "APPROVE",
  });
}

