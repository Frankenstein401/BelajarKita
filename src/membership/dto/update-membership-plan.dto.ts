import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { MembershipPlanType } from '../../generated/prisma/enums.js';

export class UpdateMembershipPlanDto {
  @ApiProperty({ example: 'Paket Belajar Mandiri Plus', description: 'Nama paket membership', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  planName?: string;

  @ApiProperty({
    enum: MembershipPlanType,
    example: MembershipPlanType.INDIVIDUAL,
    description: 'Tipe paket membership (INDIVIDUAL atau GROUP)',
    required: false,
  })
  @IsEnum(MembershipPlanType)
  @IsOptional()
  planType?: MembershipPlanType;

  @ApiProperty({ example: 5, description: 'Maksimum anggota yang dapat bergabung', required: false })
  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  maxMembers?: number;

  @ApiProperty({ example: 60, description: 'Durasi masa aktif membership dalam hari', required: false })
  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  durationDays?: number;

  @ApiProperty({ example: 120000, description: 'Harga paket dalam IDR (Rupiah)', required: false })
  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  priceIdr?: number;

  @ApiProperty({ example: 100, description: 'Bonus koin per anggota', required: false })
  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  bonusCoinPerMember?: number;

  @ApiProperty({ example: true, description: 'Status keaktifan paket membership', required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
