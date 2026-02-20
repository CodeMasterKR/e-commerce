import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator'
import { Type } from 'class-transformer'

export class CreateProductDto {
  @ApiProperty({ example: 'iPhone 15 Pro' })
  @IsString()
  @MinLength(2)
  name: string

  @ApiPropertyOptional({ example: 'Apple iPhone 15 Pro 256GB' })
  @IsString()
  @IsOptional()
  description?: string

  @ApiProperty({ example: 13500000 })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  price: number

  @ApiProperty({ example: 10 })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  stock: number

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  imageUrl?: string

  @ApiProperty({ example: 'cuid-of-category' })
  @IsString()
  categoryId: string
}
