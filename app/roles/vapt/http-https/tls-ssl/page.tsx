import { HttpModulePage } from "../_components";
import { httpModuleMap } from "../_content";

export default function TlsSslPage() {
  return <HttpModulePage module={httpModuleMap["tls-ssl"]} />;
}
