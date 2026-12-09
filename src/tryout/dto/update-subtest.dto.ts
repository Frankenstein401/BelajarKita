import { PartialType } from '@nestjs/mapped-types';
import { CreateSubtestDto } from './create-subtest.dto.js';

export class UpdateSubtestDto extends PartialType(CreateSubtestDto) {}
