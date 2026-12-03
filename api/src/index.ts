import { env } from "@/infra/env"
import { app } from "@/app"
app.listen(env.PORT, () => { console.log(`api running on port ${env.PORT.toString()}`) })
