import React from "react"
import { Icon } from "./Icon"

interface HuimaCodeIconProps {
  size?: string
}

export function HuimaCodeIcon({ size = "1.2em" }: HuimaCodeIconProps) {
  return <Icon src="/docs/img/huima-v1.svg" srcDark="/docs/img/huima-v1-white.svg" alt="Huima Code Icon" size={size} />
}
