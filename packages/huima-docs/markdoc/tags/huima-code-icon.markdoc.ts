import { HuimaCodeIcon } from "../../components"

export const huimaCodeIcon = {
  render: HuimaCodeIcon,
  selfClosing: true,
  attributes: {
    size: {
      type: String,
      default: "1.2em",
      description: "Size of the icon (CSS height value)",
    },
  },
}
