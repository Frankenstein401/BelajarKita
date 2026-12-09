import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { MembershipPlanType } from '../../generated/prisma/enums.js';

export class QueryMembershipPlanDto {
  @ApiProperty({ description: 'Pencarian nama paket membership', required: false })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiProperty({ enum: MembershipPlanType, description: 'Filter tipe paket membership', required: false })
  @IsEnum(MembershipPlanType)
  @IsOptional()
  planType?: MembershipPlanType;

  @ApiProperty({ description: 'Filter status aktif', required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  })
  isActive?: boolean;

  @ApiProperty({ description: 'Nomor halaman pagination', required: false, default: 1 })
  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @ApiProperty({ description: 'Jumlah item per halaman', required: false, default: 10 })
  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  limit?: number = 10;
}
