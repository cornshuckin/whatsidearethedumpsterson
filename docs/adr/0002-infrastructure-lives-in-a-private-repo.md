# Infrastructure lives in a private repo

This repo holds only the page and its tests, and it is public so it can serve as a work sample. The AWS infrastructure (S3, CloudFront, Route 53, the GitHub OIDC role and the billing alarm) is Terraform in the private `cornshuckin-infra` repo. That repo also hosts cornshuckin.com, so one AWS account, one state bucket and one billing alarm cover both sites. This repo's deploy job assumes the role that `cornshuckin-infra` creates, and stores no AWS keys.
