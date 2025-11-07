const $=s=>document.querySelector(s)

let styles ={
    main:[
        {
            el:'#coverColor',
            to:".cover-bg",
            property:'background',
            unit:''

    }, {
            el:'#boxW',
            to:"#box",
            property:'width',
            unit:'px'

    },
        {
            el:'#boxH',
            to:"#box",
            property:'height',
            unit:'px'

        },
        {
            el:'#borderW',
            to:"#box",
            property:'borderWidth',
            unit:'px'

        },
        {
            el:'#borderC',
            to:"#box",
            property:'borderColor',
            unit:''

        },


        {
            el:'#borderR',
            to:"#box",
            property:'borderRadius',
            unit:'px'

        },

    ],
    boxShadow:{
        value:['#000000','1px','2px','3px','4px'],
        elems:[
            {
                el:'#shX',
                to:'#box',
                index:1,
                unit:'px'
            }, {
                el:'#shY',
                to:'#box',
                index:2,
                unit:'px'
            }, {
                el:'#shBlur',
                to:'#box',
                index:3,
                unit:'px'
            }, {
                el:'#shSpread',
                to:'#box',
                index:4,
                unit:'px'
            }, {
                el:'#shColor',
                to:'#box',
                index:0,
                unit:''
            },
        ]
    }
}
styles.main.forEach(val=>{
    $(val.el).oninput=function (e){
        $(val.to).style[val.property]=e.target.value+val.unit
    }
})
styles.boxShadow.elems.forEach(val=>{
    $(val.el).oninput=function(e){
        styles.boxShadow.value[val.index]=e.target.value+val.unit
        $(val.to).style.boxShadow=styles.boxShadow.value.join(' ')

    }
})




//
// const coverBgEl=$('.cover-bg')
// const boxEl=$('#box')
// const fieldEl=$('.canvas')
// $('#coverColor').oninput=function (e){
//     coverBgEl.style.background=e.target.value
// }
// $('#boxColor').oninput=function(e){
//     boxEl.style.background=e.target.value
// }
// $('#boxW').oninput=function(e){
//     boxEl.style.width=e.target.value+'px'
// }
// $('#boxH').oninput=function (e){
//     boxEl.style.height=e.target.value+'px'
// }
// $('#borderW').oninput =function(e){
//     boxEl.style.borderWidth= e.target.value + 'px'
// }
// $('#borderC').oninput=function (e){
//     boxEl.style.borderColor = e.target.value
// }
// $('#borderR').oninput=function(e){
//     boxEl.style.borderRadius =e.target.value +'px'
// }
// const shadowArr=['#000000','1px','2px','3px','4px']
// $('#shX').oninput=function(e){
//     shadowArr[1]=e.target.value+'px'
//   boxEl.style.boxShadow=shadowArr.join(' ')
// }
// $('#shY').oninput=function(e){
//     shadowArr[2]=e.target.value+'px'
//     boxEl.style.boxShadow=shadowArr.join(' ')
// }
// $('#shBlur').oninput=function (e){
//     shadowArr[3]=e.target.value+'px'
//     boxEl.style.boxShadow=shadowArr.join(' ')
// }
// $('#shSpread').oninput=function(e){
//     shadowArr[4]=e.target.value +'px'
//     boxEl.style.boxShadow=shadowArr.join(' ')
// }
//
// $('#shColor').oninput=function(e){
//     shadowArr[0]=e.target.value
//     boxEl.style.boxShadow=shadowArr.join(' ')
// }
//
