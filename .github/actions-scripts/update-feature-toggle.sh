#!/bin/bash +x

FEATURE_TOGGLES=$1
configXmlPath="app/src/main/res/values/feature_toggle.xml"

xmlContents=$(<${configXmlPath})
echo "$xmlContents"

IFS=":"
featuresArray=("$FEATURE_TOGGLES")
for key in "${!featuresArray[@]}"; do
    echo "$xmlContents" | perl -pe "s/\<bool name=\"${featuresArray[$key]}\">false/<bool name=\"${featuresArray[$key]}\">true/" > $configXmlPath
    xmlContents=$(<${configXmlPath})
    echo "$xmlContents"
done
