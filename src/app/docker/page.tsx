import type { Metadata } from "next";
import { SAMPLE_CONTAINERS, SAMPLE_DOCKER_IMAGES } from "@/lib/devops-data";
import { getDockerConfigs } from "@/lib/repo-configs";
import { DockerClient } from "@/components/docker/DockerClient";

export const metadata: Metadata = {
  title: "Docker Management",
  description:
    "Multi-stage Dockerfile, Docker Compose configuration, container health probes, and registry architecture.",
};

export default function DockerPage() {
  const configs = getDockerConfigs();
  return (
    <DockerClient
      configs={configs}
      images={SAMPLE_DOCKER_IMAGES}
      containers={SAMPLE_CONTAINERS}
    />
  );
}
