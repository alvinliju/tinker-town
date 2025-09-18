'use client'
import React from 'react'
import { SheetName } from '@/utils/pixi/spritesheet/spritesheet'
import { sprites } from '@/utils/pixi/spritesheet/spritesheet'

type TileGridItemProps = {
    sheetName: SheetName
    spriteName: string
    selected: boolean
    onClick: () => void
}

const TileGridItem: React.FC<TileGridItemProps> = ({ sheetName, spriteName, selected, onClick }) => {

    const Tile = () => {
        // Handle individual assets differently from spritesheets
        if (sheetName === 'assets') {
            const { width, height, filename } = sprites.spriteSheetDataSet[sheetName].sprites[spriteName]
            if (!filename) {
                return <div>Error: No filename</div>
            }
            const encodedFilename = encodeURIComponent(filename)
            const assetUrl = `/sprites/assets/${encodedFilename}`
            
            const higherDimension = Math.max(width, height)
            const scale = 64 / higherDimension

            return (
                <div style={{
                    backgroundImage: `url(${assetUrl})`,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    width: `${width * scale}px`,
                    height: `${height * scale}px`,
                    imageRendering: 'pixelated'
                }}></div>
            )
        }

        // Original spritesheet logic
        const src = sprites.spriteSheetDataSet[sheetName].url
        const { x, y, width, height } = sprites.spriteSheetDataSet[sheetName].sprites[spriteName]
        const sheetWidth = sprites.spriteSheetDataSet[sheetName].width // Width of the whole sprite sheet
        const sheetHeight = sprites.spriteSheetDataSet[sheetName]. height // Height of the whole sprite sheet

        const higherDimension = Math.max(width, height)
        const scale = 64 / higherDimension

        return (
            <div style={{
                backgroundImage: `url(${src})`,
                backgroundPosition: `-${x * scale}px -${y * scale}px`,
                backgroundSize: `${sheetWidth * scale}px ${sheetHeight * scale}px`,
                width: `${width * scale}px`,
                height: `${height * scale}px`,
                imageRendering: 'pixelated'
            }}></div>
        )
    }

    const TileOrEmpty = () => {
        if (spriteName === 'empty') {
            return <div className='w-full h-full'></div>
        } else {
            return <Tile />
        }
    }

    return (
        <div className={`${spriteName === 'empty' ? 'pointer-events-none' : ''} w-full aspect-square hover:bg-light-secondary cursor-pointer rounded-lg flex flex-col items-center justify-between animate-colors ${selected ? 'bg-light-secondary' : ''}`} onClick={onClick}>
            <div className='w-full grow grid place-items-center'>
                <TileOrEmpty />
            </div>
            {/* <p className='text-sm'>{sprite}</p> */}
        </div>
    )
}

export default TileGridItem
