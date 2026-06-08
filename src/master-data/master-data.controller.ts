import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { MasterDataService } from './master-data.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('master-data')
export class MasterDataController {
  constructor(private readonly masterDataService: MasterDataService) {}

  @Get('provinces')
  getProvinces() {
    return this.masterDataService.getProvinces();
  }

  @Get('provinces/:id/cities')
  getCities(@Param('id', ParseIntPipe) id: number) {
    return this.masterDataService.getCitiesByProvince(id);
  }

}
