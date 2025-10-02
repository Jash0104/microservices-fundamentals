import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import { GeneralModule } from './general/general.module';

@Module({
  imports: [GeneralModule, ProductsModule],
})
export class AppModule {}
