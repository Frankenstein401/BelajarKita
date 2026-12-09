import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { MembershipPlanType } from '../../generated/prisma/enums.js';

export class CreateMembershipPlanDto {
  @ApiProperty({ example: 'Paket Belajar Mandiri (30 Hari)', description: 'Nama paket membership' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  planName: string;

  @ApiProperty({
    enum: MembershipPlanType,
    example: MembershipPlanType.INDIVIDUAL,
    description: 'Tipe paket membership (INDIVIDUAL atau GROUP)',
    required: false,
    default: MembershipPlanType.INDIVIDUAL,
  })
  @IsEnum(MembershipPlanType)
  @IsOptional()
  planType?: MembershipPlanType = MembershipPlanType.INDIVIDUAL;

  @ApiProperty({ example: 1, description: 'Maksimum anggota yang dapat bergabung', required: false, default: 1 })
  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  maxMembers?: number = 1;

  @ApiProperty({ example: 30, description: 'Durasi masa aktif membership dalam hari', required: false, default: 30 })
  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  durationDays?: number = 30;

  @ApiProperty({ example: 75000, description: 'Harga paket dalam IDR (Rupiah)' })
  @IsInt()
  @Min(0)
  @Type(() => Number)
  priceIdr: number;

  @ApiProperty({ example: 50, description: 'Bonus koin per anggota', required: false, default: 0 })
  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  bonusCoinPerMember?: number = 0;

  @ApiProperty({ example: true, description: 'Status keaktifan paket membership', required: false, default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean = true;
}
