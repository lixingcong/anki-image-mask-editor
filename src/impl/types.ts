interface Point
{
    x:number
    y:number
    transform(dx:number, dy:number):void
    transformed(dx:number, dy:number):Point
}

interface Size
{
    w:number
    h:number
    area():number
}

interface Rect
{
    topLeft:Point
    size: Size
    selected: boolean

    contains(p:Point):boolean
    get center():Point
    scale(f:number):void
}

interface CanvasProps
{
    hasLoadedImage: boolean
    canvasSize: Size
    rects: Rect[]
    selectedRectIndex: number
    reorder: boolean
}

// implement 1
class PointImpl implements Point
{
    x:number
    y:number

    constructor(x:number, y:number)
    {
        this.x = x
        this.y = y
    }

    transform(dx:number, dy:number):void
    {
        this.x += dx
        this.y += dy
    }

    transformed(dx:number, dy:number):Point
    {
        const ret=new PointImpl(this.x, this.y)
        ret.transform(dx,dy)
        return ret
    }
}

class SizeImpl implements Size
{
    w:number
    h:number
    constructor(w:number, h:number)
    {
        this.w=w
        this.h=h
    }

    area():number
    {
        return Math.abs(this.w) * Math.abs(this.h)
    }
}

class RectImpl implements Rect
{
    topLeft:Point
    size: Size
    selected: boolean

    constructor(topLeft:Point, size:Size,selected:boolean)
    {
        this.topLeft = topLeft
        this.size = size
        this.selected = selected
    }

    contains(p:Point){
        const TL:Point = new PointImpl(this.topLeft.x, this.topLeft.y) // top left
        const BR:Point = TL.transformed(this.size.w, this.size.h) // bottom right

        if(this.size.w < 0)
            [TL.x, BR.x] = [BR.x, TL.x]

        if(this.size.h < 0)
            [TL.y, BR.y] = [BR.y, TL.y]

        return p.x>=TL.x && p.x<=BR.x && p.y>=TL.y && p.y<=BR.y
    }

    get center():Point{
        return this.topLeft.transformed(this.size.w/2, this.size.h/2)
    }

    scale(f:number){
        this.topLeft.x*=f
        this.topLeft.y*=f
        this.size.w*=f
        this.size.h*=f
    }
}
// implement 2

export { type Point, PointImpl, type Size, SizeImpl, type Rect, RectImpl, type CanvasProps}