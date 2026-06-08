import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { PackagesService } from './packages.service';

@Controller('packages')
export class PackagesController {
  constructor(private readonly packagesService: PackagesService) {}

  @Get()
  getAllPackages() {
    return this.packagesService.getAllPackages();
  }

  @Get(':id')
  getPackageById(@Param('id', ParseIntPipe) id: number) {
    return this.packagesService.getPackageById(id);
  }
}
