import { MIMEType } from "../../../src/index.js"
import packageData from "../../../package.json" with {type: "json"}

export default {
  MIMEType: MIMEType,
  version: packageData.version
}
