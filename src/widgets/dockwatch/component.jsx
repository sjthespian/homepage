import { useTranslation } from "next-i18next/pages";

import Block from "components/services/widget/block";
import Container from "components/services/widget/container";
import useWidgetAPI from "utils/proxy/use-widget-api";

export default function Component({ service }) {
  const { t } = useTranslation();
  const { widget } = service;
  const { data, error } = useWidgetAPI(widget, "overview");

  if (error) {
    return <Container service={service} error={error} />;
  }

  if (!data) {
    return (
      <Container service={service}>
        <Block label="docker.running" />
        <Block label="dockwatch.stopped" />
        <Block label="docker.healthy" />
        <Block label="docker.unhealthy" />
        <Block label="docker.updated" />
        <Block label="dockwatch.outdated" />
        <Block label="dockwatch.unchecked" />
        <Block label="dockwatch.critical" />
        <Block label="dockwatch.high" />
        <Block label="dockwatch.medium" />
        <Block label="dockwatch.low" />
      </Container>
    );
  }

  const MAX_ALLOWED_FIELDS = 4;
  if (widget.fields?.length == 0 || !widget.fields) {
    widget.fields = ["running", "stopped", "healthy", "unhealthy"];
  } else if (widget.fields?.length > MAX_ALLOWED_FIELDS) {
    widget.fields = widget.fields.slice(0, MAX_ALLOWED_FIELDS);
  }

  return (
    <Container service={service}>
      <Block
        label="docker.running"
        field="dockwatch.running"
        value={t("common.number", { value: data.response.status.running })}
      />
      <Block
        label="dockwatch.stopped"
        field="dockwatch.stopped"
        value={t("common.number", { value: data.response.status.stopped })}
      />
      <Block
        label="docker.healthy"
        field="dockwatch.healthy"
        value={t("common.number", { value: data.response.health.healthy })}
      />
      <Block
        label="docker.unhealthy"
        field="dockwatch.unhealthy"
        value={t("common.number", { value: data.response.health.unhealthy })}
      />
      <Block
        label="docker.unknown"
        field="dockwatch.unknown"
        value={t("common.number", { value: data.response.health.unknown })}
      />
      <Block label="dockwatch.updated" value={t("common.number", { value: data.response.updates.uptodate })} />
      <Block label="dockwatch.outdated" value={t("common.number", { value: data.response.updates.outdated })} />
      <Block label="dockwatch.unchecked" value={t("common.number", { value: data.response.updates.unchecked })} />
      <Block label="dockwatch.critical" value={t("common.number", { value: data.response.vulns.critical })} />
      <Block label="dockwatch.high" value={t("common.number", { value: data.response.vulns.high })} />
      <Block label="dockwatch.medium" value={t("common.number", { value: data.response.vulns.medium })} />
      <Block label="dockwatch.low" value={t("common.number", { value: data.response.vulns.low })} />
    </Container>
  );
}
