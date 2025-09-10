import { type Point, PointImpl, RectImpl, type Size, SizeImpl } from "./types";

class RectFactory extends RectImpl {
    constructor(startX:number, startY:number, width:number|null, height:number|null) {
        const valid = null!==width && null !== height
        const size = valid ? new SizeImpl(width, height) : new SizeImpl(0,0)
        const topLeft = new PointImpl(startX, startY)

        super(topLeft, size, false)
    }

    setSize(w:number , h:number){
        this.size.w = w
        this.size.h = h
    }

    draw(canvas:HTMLCanvasElement, fillColor:string, arrayIndex:number) {
        const ctx = canvas.getContext('2d')!
        const P = this.topLeft
        const S = this.size

        ctx.beginPath();
        ctx.moveTo(P.x, P.y)
        ctx.lineTo(P.x+S.w, P.y)
        ctx.lineTo(P.x+S.w, P.y+S.h)
        ctx.lineTo(P.x, P.y+S.h)
        ctx.lineTo(P.x, P.y)

        // 填充颜色
        ctx.fillStyle = fillColor
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.stroke();

        // 写字
        if(arrayIndex >= 0){
            ctx.font = "15px Arial";
            ctx.fillStyle = "white";
            const center = this.center
            ctx.fillText(arrayIndex+1+'', center.x, center.y);
        }
    }

    moveTo(x:number, y:number){
        this.topLeft.x=x
        this.topLeft.y=y
    }

    // 面积占比，返回百分比
    areaPercentIn(sceneSize:Size):number{
        const thisArea = this.size.area()
        if (thisArea > 0)
            return thisArea / sceneSize.area() * 100.0
        return 0
    }
}


export {RectFactory}