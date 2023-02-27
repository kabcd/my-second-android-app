#!/usr/bin/env node

import { context, getOctokit } from "@actions/github";
import { setOutput } from "@actions/core";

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

  await octokit.rest.pulls.createReview({
    owner: owner,
    repo: repo,
    pull_number: number,
    event: "APPROVE",
  });
}

