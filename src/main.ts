import { NestFactory } from '@nestjs/core';
import { AppModule } from './infrastructure/modules/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  console.log("app listening on port 3000-");

  await app.listen(3000);
}
bootstrap();
