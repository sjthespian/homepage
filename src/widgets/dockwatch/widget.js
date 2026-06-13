//
// DockWatch API documentation: https://dockwatch.wiki/pages/misc/api/#overview
//
import credentialedProxyHandler from "utils/proxy/handlers/credentialed";

const widget = {
  api: "{url}/api/{endpoint}",
  proxyHandler: credentialedProxyHandler,

  mappings: {
    containers: { endpoint: "stats/containers" },
    metrics: { endpoint: "stats/metrics" },
    overview: { endpoint: "stats/overview" },
  },
};

export default widget;
