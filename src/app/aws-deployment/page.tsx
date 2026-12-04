import type { Metadata } from "next";
import {
  DEPLOYMENT_READINESS_CHECKS,
  IAM_PERMISSIONS_POLICY,
  REQUIRED_GITHUB_SECRETS,
} from "@/lib/devops-data";
import { getWorkflowConfigs } from "@/lib/repo-configs";
import { AwsDeploymentClient } from "@/components/aws/AwsDeploymentClient";

export const metadata: Metadata = {
  title: "AWS Deployment",
  description:
    "AWS ECR and EC2 deployment architecture, IAM permissions, GitHub secrets, and deployment readiness.",
};

export default function AwsDeploymentPage() {
  const workflows = getWorkflowConfigs();
  return (
    <AwsDeploymentClient
      checks={DEPLOYMENT_READINESS_CHECKS}
      secrets={REQUIRED_GITHUB_SECRETS}
      iamPolicy={IAM_PERMISSIONS_POLICY}
      awsWorkflowYaml={workflows.awsDeploy}
    />
  );
}
