import { Logger, LoggerOptions } from 'winston';
import type { ModuleMetadata, Type } from '@nestjs/common';

export interface WinstonOptionsFactory {
  createWinstonModuleOptions():
    | Promise<WinstonModuleOptions>
    | WinstonModuleOptions;
}

export interface WinstonModuleOptions extends LoggerOptions {
  instance?: Logger;
}

export interface WinstonModuleAsyncOptions
  extends Pick<ModuleMetadata, 'imports'> {
  useClass?: Type<WinstonOptionsFactory>;
  useFactory?: (
    ...args: any[]
  ) => Promise<WinstonModuleOptions> | WinstonModuleOptions;
  inject?: any[];
}
