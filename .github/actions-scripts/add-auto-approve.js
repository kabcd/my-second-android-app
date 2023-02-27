import * as core from "@actions/core";
import * as github from "@actions/github";

async function run() {
  const token = process.env.GH_TOKEN
  const prNumber = context.payload.pull_request?.number;
  const client = github.getOctokit(token);

  try {
    const { owner, repo } = context.repo;

    await client.rest.pulls.createReview({
      owner: context.repo.owner,
      repo: context.repo.repo,
      pull_number: prNumber,
      body: reviewMessage,
      event: "APPROVE",
    });
    core.info(`Success when approve PR #${prNumber}`);
  } catch (error) {
    core.setFailed("error when approve PR");
  }
}

run();
