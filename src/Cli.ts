import * as Command from "@effect/cli/Command"
import { HttpClient } from "@effect/platform"
import { Console, Effect } from "effect"

const command = Command.make("hello")
  .pipe(
    Command.withSubcommands([
      Command.make(
        "sdk",
        {},
        Effect.fn(function*() {
          yield* Effect.logInfo("START")
          const client = yield* HttpClient.HttpClient
          yield* Console.log({ client })
          // const sdk = yield* Forgejo.make(client)
          // yield* Console.log({ sdk })
          // yield* Console.log(client)
          yield* Effect.logInfo("STOP")
        })
      )
    ])
  )

export const run = Command.run(command, {
  name: "Hello World",
  version: "0.0.0"
})
