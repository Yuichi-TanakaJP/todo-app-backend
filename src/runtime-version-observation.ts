// Record only after the server has started. Do not expose version metadata in public API responses.
export function recordRuntimeVersion() {
  const commitSha = process.env.RENDER_GIT_COMMIT;
  const serviceId = process.env.RENDER_SERVICE_ID;
  console.info(JSON.stringify({
    event: "software_factory.runtime_version",
    schema_version: 1,
    service: "todo-app-backend",
    provider: "render",
    phase: "runtime",
    runtime: "nodejs",
    version: process.version,
    observed_at: new Date().toISOString(),
    deployment_id: null,
    service_id: serviceId && /^srv-[a-z0-9]{1,96}$/.test(serviceId) ? serviceId : null,
    commit_sha: commitSha && /^[a-f0-9]{40}$/.test(commitSha) ? commitSha : null,
    environment: null,
  }));
}
