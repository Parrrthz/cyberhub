import { HttpModulePage } from "../_components";
import { httpModuleMap } from "../_content";

export default function AuthorizationHeadersPage() {
  return <HttpModulePage module={httpModuleMap["authorization-headers"]} />;
}
