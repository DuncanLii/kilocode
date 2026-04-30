// HuimaClaw SolidJS webview entry point

import { render } from "solid-js/web"
import "@huimacode/huima-ui/styles"
import "./huimaclaw.css"
import { HuimaClawApp } from "./HuimaClawApp"

const root = document.getElementById("root")
if (root) {
  render(() => <HuimaClawApp />, root)
}
