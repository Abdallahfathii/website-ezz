<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProductResource\Pages\CreateProduct;
use App\Filament\Resources\ProductResource\Pages\EditProduct;
use App\Filament\Resources\ProductResource\Pages\ListProducts;
use App\Models\Product;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;

class ProductResource extends Resource
{
    protected static ?string $model = Product::class;

    protected static ?string $navigationIcon = 'heroicon-o-cube';

    protected static ?string $navigationGroup = 'Catalog';

    protected static ?int $navigationSort = 1;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Details')->schema([
                Forms\Components\TextInput::make('name')
                    ->required()
                    ->maxLength(255)
                    ->live(onBlur: true)
                    ->afterStateUpdated(function (Forms\Get $get, Forms\Set $set, ?string $state) {
                        if ($get('slug_enabled') && filled($state)) {
                            $set('slug', str($state)->slug());
                        }
                    }),
                Forms\Components\Hidden::make('slug_enabled')->default(true),
                Forms\Components\TextInput::make('slug')
                    ->required()
                    ->maxLength(255)
                    ->unique(ignoreRecord: true)
                    ->rule('alpha_dash'),
                Forms\Components\Select::make('category_id')
                    ->relationship('category', 'name')
                    ->searchable()
                    ->preload()
                    ->required(),
                Forms\Components\Textarea::make('description')
                    ->rows(4)
                    ->columnSpanFull(),
                Forms\Components\TextInput::make('price')
                    ->numeric()
                    ->required()
                    ->minValue(0)
                    ->prefix(fn () => config('paymob.currency')),
                Forms\Components\TextInput::make('sale_price')
                    ->numeric()
                    ->minValue(0)
                    ->helperText('Leave empty when the product is not on sale.')
                    ->prefix(fn () => config('paymob.currency')),
                Forms\Components\TextInput::make('stock')
                    ->numeric()
                    ->required()
                    ->minValue(0),
                Forms\Components\Toggle::make('is_active')
                    ->default(true)
                    ->helperText('Inactive products are hidden from the storefront.'),
                Forms\Components\Toggle::make('is_featured')
                    ->helperText('Featured products appear on the home page.'),
            ])->columns(2),

            Forms\Components\Section::make('Images')->schema([
                Forms\Components\Repeater::make('images')
                    ->relationship()
                    ->schema([
                        Forms\Components\FileUpload::make('image_path')
                            ->image()
                            ->disk('public')
                            ->directory('products')
                            ->required()
                            ->columnSpan(2),
                        Forms\Components\TextInput::make('sort_order')
                            ->numeric()
                            ->default(0),
                    ])
                    ->columns(3)
                    ->defaultItems(1)
                    ->maxItems(8)
                    ->reorderable(),
            ]),

            Forms\Components\Section::make('Variants')->schema([
                Forms\Components\Repeater::make('variants')
                    ->relationship()
                    ->schema([
                        Forms\Components\TextInput::make('name')
                            ->required()
                            ->maxLength(255),
                        Forms\Components\TextInput::make('price_modifier')
                            ->numeric()
                            ->default(0)
                            ->prefix(fn () => config('paymob.currency'))
                            ->helperText('Added to (or subtracted from) the product price.'),
                        Forms\Components\TextInput::make('stock')
                            ->numeric()
                            ->default(0)
                            ->minValue(0),
                    ])
                    ->columns(3)
                    ->collapsible()
                    ->collapsed(),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                Tables\Columns\ImageColumn::make('primary_image')
                    ->label('')
                    ->getStateUsing(fn (Product $record) => $record->images->first()?->image_path)
                    ->circular()
                    ->width(44),
                Tables\Columns\TextColumn::make('name')
                    ->searchable()
                    ->description(fn (Product $record) => $record->category?->name),
                Tables\Columns\TextColumn::make('price')
                    ->money(fn () => config('paymob.currency'))
                    ->sortable(),
                Tables\Columns\TextColumn::make('sale_price')
                    ->money(fn () => config('paymob.currency'))
                    ->placeholder('—')
                    ->color('danger')
                    ->sortable(),
                Tables\Columns\TextColumn::make('stock')
                    ->badge()
                    ->color(fn (int $state) => $state <= 5 ? 'danger' : ($state <= 15 ? 'warning' : 'success')),
                Tables\Columns\IconColumn::make('is_featured')
                    ->boolean(),
                Tables\Columns\IconColumn::make('is_active')
                    ->boolean(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('category_id')
                    ->label('Category')
                    ->relationship('category', 'name')
                    ->searchable()
                    ->preload(),
                Tables\Filters\TernaryFilter::make('is_featured'),
                Tables\Filters\TernaryFilter::make('is_active')
                    ->default(true),
                Tables\Filters\Filter::make('on_sale')
                    ->label('On sale')
                    ->query(fn (Builder $query) => $query->whereNotNull('sale_price')->whereColumn('sale_price', '<', 'price')),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListProducts::route('/'),
            'create' => CreateProduct::route('/create'),
            'edit' => EditProduct::route('/{record}/edit'),
        ];
    }
}