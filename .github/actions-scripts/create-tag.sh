#!/bin/bash +x

BRANCH_NAME=$1
BUILD_NUMBER=$2
USER_ENVIRONMENT=$3

CHANGES_COUNT=$(git status --porcelain | wc -l)
echo "CHANGES_COUNT=$CHANGES_COUNT"

if [ "$CHANGES_COUNT" != 0 ]; then
  git checkout -b "temp_branch"
  git commit -am "update_feature_toggles"
fi

tagName="v${BUILD_NUMBER}-${USER_ENVIRONMENT}"
git tag -a "$tagName" -m "Github - Build for v${tagName}"
git push origin "$tagName"

if [ "$CHANGES_COUNT" != 0 ]; then
  git checkout "$BRANCH_NAME"
  git branch -D "temp_branch"
fi
