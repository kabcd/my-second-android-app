#!/bin/bash +x

FEATURE_TOGGLES=$1
configXmlPath="app/src/main/res/values/feature_toggle.xml"

xmlContents=$(<${configXmlPath})

featuresArray=($(echo "$FEATURE_TOGGLES" | tr ';' ' '))
for key in "${!featuresArray[@]}"; do
  echo "$xmlContents" | perl -pe "s/\<bool name=\"${featuresArray[$key]}\">false/<bool name=\"${featuresArray[$key]}\">true/" >$configXmlPath
  xmlContents=$(<${configXmlPath})
done
