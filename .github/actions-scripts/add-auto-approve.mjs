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

  await octokit.rest.pulls.createReview({
    owner: owner,
    repo: repo,
    issue_number: number,
    event: "APPROVE",
  });
  setOutput("xtag", `Approve PR #${number}`);
}

