import { HttpModulePage } from "../_components";
import { httpModuleMap } from "../_content";

export default function AuthenticationHeadersPage() {
  return <HttpModulePage module={httpModuleMap["authentication-headers"]} />;
}
