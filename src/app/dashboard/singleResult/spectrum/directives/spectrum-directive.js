(function () {
    'use strict';
    var app=angular.module('dashboard');

    app.directive('spectrum',spectrum);
    spectrum.$inject = ["HighlightService"];
    function spectrum(HighlightService) {

        return{
            restrict:'E',
            scope: {
                data: '=',
                updateView: '=',
                ionTypeAnnot:'='

            },
            link:  function (scope, element) {
                var data;

                scope.$watch('updateView', function(newVal) {
                    if(newVal) {
                        data=scope.data;
                        renderSpectrum(data,scope.ionTypeAnnot);
                    }
                }, true);


                scope.$watch('ionTypeAnnot', function(newVal) {
                    d3.select(element[0]).selectAll('.barLabelGroup').selectAll('text').text(
                        function (d,i,j) {

                                if(scope.ionTypeAnnot){
                                    return d.ionAnnot;
                                }else{
                                    return d.condensedSeqAnnot;
                                }

                        });

                }, true);


                function renderSpectrum(data, ionTypeAnnot) {

                    var margin = {top: 90, right: 40, bottom: 75, left: 40},
                        margin2 = {top: 340, right: 40, bottom: 30, left: 40},
                        width = 750 - margin.left - margin.right,
                        height = 400 - margin.top - margin.bottom,
                        height2 = 400 - margin2.top - margin2.bottom;
                    var fullHeight=height + margin.top + margin.bottom,
                        fullWidth=width + margin.left + margin.right;

                    var x = d3.scale.linear().range([0, width-5]),//-50??
                        x2 = d3.scale.linear().range([0, width-5]),//range([0, width])
                        y = d3.scale.linear().range([height, 0]),
                        y2 = d3.scale.linear().range([height2, 0]);

                    var xAxis = d3.svg.axis().scale(x).orient("bottom"),
                        xAxis2 = d3.svg.axis().scale(x2).orient("bottom"),
                        yAxis = d3.svg.axis().scale(y).orient("left");

                    x.domain(d3.extent(data, function(d) { return d.mz;}));
                    y.domain([0, d3.max(data, function(d) { return d.perci;})]);
                    x2.domain(x.domain());
                    y2.domain(y.domain());

                    var brush = d3.svg.brush()
                        .x(x2)
                        .on("brushend", brushed);

                    var svg = d3.select(element[0]).append("svg")
                        .attr("width","100%")
                        .attr("height", height + margin.top + margin.bottom)
                        .attr("preserveAspectRatio", "none")
                        .attr("viewBox", "0 0 " + fullWidth+ " " +  fullHeight);

                    var focus = svg.append("g")
                        .attr("class", "focus")
                        .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

                    var context = svg.append("g")
                        .attr("class", "context")
                        .attr("transform", "translate(" + margin2.left + "," + margin2.top + ")");

                    focus.append("g")
                        .attr("class", "x axis")
                        .attr("transform", "translate(0," + height + ")")
                        .call(xAxis)
                        .append("text")
                        .attr("y", margin2.bottom-15)
                        .attr("x", width+5)
                        .text("m/z");

                    focus.append("g")
                        .attr("class", "y axis")
                        .call(yAxis)
                        .append("text")
                        .attr("y", -20)
                        .attr("x", -30 )
                        .text("Intensity (%)");

                    var clipPath = focus.append("defs")
                        .append("clipPath")
                        .attr("id", "clip")
                        .append("rect")
                        .attr("width", width)
                        .attr("height", height);

                    //enter
                    var bars =  focus.selectAll('.bar')
                        .data(data)
                        .enter().append("rect")
                        .classed('bar', true)
                        .attr("height", function (d, i) {return height - y(d.perci);})
                        .attr("width", 2)
                        .attr("x", function (d, i) {return x(d.mz);})
                        .attr("y", function (d, i) {return y(d.perci);})
                        .attr("mz", function (d, i) {return d.mz;})
                        .attr("clip-path", "url(#clip)")
                        .style("fill",function (d) {
                            if(d.hasAnnot){
                                return "steelblue";
                            }else if(d.isIsotope){
                                return "#f6c23e";
                            }else{
                                return "black";
                            }
                        });

                    var barlabG=focus.selectAll('.barLabelGroup')
                        .data(data).enter()
                        .append("g")
                        .classed('barLabelGroup', true)
                        .attr("transform",function (d) {
                            var xTrans=x(d.mz)-17;
                            var yTrans=y(d.perci)-3;
                           return "translate("+xTrans+","+yTrans+")";
                        })
                        .attr('mz',function (d) {
                            return d.mz;
                        })
                        .attr('i',function (d) {
                            return d.perci;
                        });

                    //visibleLabels => this part of code should be externalized to a service because it is repeated in the brush
                    var selectedLabels=[];
                    var brushSize=data[data.length-1].mz-data[0].mz;
                    var windowSize= Math.ceil(brushSize/4);
                    var idx=0;
                    var mz=data[0].mz;
                    var n=1;
                    while(idx<data.length){
                        var end=data[0].mz+(n*windowSize);
                        var windowData=[];
                        while(mz<end && idx<data.length){
                            mz=data[idx].mz;
                            windowData.push(data[idx]);
                            idx++;
                        }
                        windowData.sort(function(d1, d2) {
                            return d2.perci - d1.perci;
                        });
                        if(windowData.length>0){
                            var target=windowData[0].perci;
                            selectedLabels.push(windowData[0].mz);
                            var l=windowData.length;
                            if(l>5){
                                l=5;
                            }
                            for(var i = 0; i < l; i++){
                                if(target-windowData[i].perci>20){
                                    target=windowData[i].perci;
                                    selectedLabels.push(windowData[i].mz);
                                }
                            }
                        }
                        n++;
                    }

                    barlabG.selectAll('.barLabel')
                        .data(function (d) {
                            var notRevAnnot=d.spectraAnnot;
                            var reversedAnnot = notRevAnnot.slice(1, notRevAnnot.length).reverse();
                            reversedAnnot.unshift(notRevAnnot[0]);
                            return reversedAnnot;
                        }).enter()
                        .append("text")
                        .classed('barLabel', true)
                        .attr('y', function (d,i) {
                            return -(i*15);
                        })
                        .attr('visibility',function (d) {
                            if(selectedLabels.includes(+d3.select(this.parentNode).attr('mz'))){
                                return "visible";
                            }else{
                                return "hidden";
                            }
                        })
                        .text(function (d,i,j) {
                            if(scope.ionTypeAnnot){
                                return d.ionAnnot;
                            }else{
                                return d.condensedSeqAnnot;
                            }
                        })
                        .on('mouseover',function (d,i,j) {
                            if(i!=0){
                                d3.select(this).style("font-weight","bold");
                                if(data[j].hasAnnot){
                                    var lenAnnot=data[j].spectraAnnot.length-1;
                                    if(i<=lenAnnot){
                                        HighlightService.highlightMol(data[j].annot[lenAnnot-i]);
                                    }
                                }
                            }
                        })
                        .on('mouseleave',function () {
                            d3.select(this).style("font-weight",100);
                            HighlightService.removeHighlight();
                        });


                    focus.select(".x.axis").call(xAxis);
                    focus.select(".y.axis").call(yAxis);

                    var subBars = context.selectAll('.subBar')
                        .data(data);

                    subBars.enter().append("rect")
                        .classed('subBar', true)
                        .attr("height", function (d, i) {return height2 - y2(d.perci);})
                        .attr("width", 2)
                        .attr("x", function (d, i) {return x2(d.mz);})
                        .attr("y", function (d, i) {return y2(d.perci);});

                    context.append("g")
                        .attr("class", "x axis")
                        .attr("transform", "translate(0," + height2 + ")")
                        .call(xAxis2);

                    context.append("g")
                        .attr("class", "x brush")
                        .call(brush)
                        .selectAll("rect")
                        .attr("y", -6)
                        .attr("height", height2 + 7);



                    function brushed() {
                        //check if empty()
                        var updatedData;
                        var addInvBars=false;
                        var brushStart=+brush.extent()[0];
                        var brushEnd=+brush.extent()[1];
                        if(brushStart != brushEnd)
                        {
                            addInvBars=true;
                            updatedData = data.filter(function(d){
                                return (brushStart <= d.mz) && (d.mz <= brushEnd);
                            });
                        } else {
                            updatedData=data;
                            brushStart=data[0].mz;
                            brushEnd=data[data.length-1].mz;
                        }

                        var selectedLabels=[];
                        if (updatedData.length>0){
                           //visibleLabels
                           var brushSize=brushEnd-brushStart;
                           var windowSize= Math.ceil(brushSize/4);
                           var idx=0;
                           var mz=updatedData[0].mz;
                           var n=0;
                           while(idx<updatedData.length){
                               var end=brushStart+((n+1)*windowSize);
                               var windowData=[];
                               while(mz<end && idx<updatedData.length){
                                   mz=updatedData[idx].mz;
                                   windowData.push(updatedData[idx]);
                                   idx++;
                               }
                               windowData.sort(function(d1, d2) {
                                   return d2.perci - d1.perci;
                               });
                               if(windowData.length>0){
                                   var target=windowData[0].perci;
                                   selectedLabels.push(windowData[0].mz);
                                   var l=windowData.length;
                                   if(l>5){
                                       l=5;
                                   }
                                   for(var i = 0; i < l; i++){
                                       if(target-windowData[i].perci>20){
                                           target=windowData[i].perci;
                                           selectedLabels.push(windowData[i].mz);
                                       }
                                   }
                               }
                               n++;
                           }
                       }

                        if(addInvBars){
                            var invBarStart={
                                mz:brush.extent()[0],
                                perci:50
                            };
                            var invBarEnd={
                                mz:brush.extent()[1],
                                perci:50
                            };
                            updatedData.unshift(invBarStart);
                            updatedData.push(invBarEnd);

                        }

                        //update
                        var maxY=d3.max(updatedData, function(d) { return d.perci;});
                        x.domain(d3.extent(updatedData, function(d) { return d.mz;}));
                        y.domain([0,maxY]);

                        focus.selectAll('.bar')
                            .attr("x", function (d, i) {
                                var mz=x(d.mz);
                                if(mz>=0){
                                    return mz;
                                }else{
                                    return "-420";
                                }
                            })
                            .attr("y", function (d, i) {
                                return y(d.perci);
                            })
                            .attr("height", function (d, i) {return height - y(d.perci);});

                        focus.selectAll('.barLabelGroup')
                            .attr("transform",function (d) {
                                var mz=x(d.mz);
                                var xTrans=-696;
                                var yTrans=-696;
                                if(mz>=0){
                                   xTrans=mz-17;
                                   yTrans=y(d.perci)-3;
                                }
                                return "translate("+xTrans+","+yTrans+")";
                            })
                            .selectAll('.barLabel')
                            .attr('visibility',function (d) {
                                if(selectedLabels.includes(+d3.select(this.parentNode).attr('mz'))){
                                    return "visible";
                                }else{
                                    return "hidden";
                                }

                            });
                        focus.select(".x.axis").call(xAxis);
                        focus.select(".y.axis").call(yAxis);

                        if(addInvBars){
                            updatedData.splice(0,1);
                            updatedData.splice(updatedData.length-1,1);
                        }
                        //focus.selectAll('.bar').data(updatedData).exit().remove();
                       //scope.$apply();

                    }
                    /*
                    function resetBrush() {
                        brush
                            .clear()
                            .event(d3.select(".brush"));
                    }*/
                }


            }
        };
    }
})();
