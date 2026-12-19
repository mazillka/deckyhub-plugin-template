import decky


class Plugin:
    async def hello(self) -> str:
        return "Hello from the backend"

    async def _main(self):
        decky.logger.info("My Plugin loaded")

    async def _unload(self):
        decky.logger.info("My Plugin unloaded")
