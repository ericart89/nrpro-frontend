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
                            if (data[j].perci > 30) {
                                if(scope.ionTypeAnnot){
                                    return d.ionAnnot;
                                }else{
                                    return d.condensedSeqAnnot;
                                }
                            }else{return "";}
                        });

                }, true);

                function renderSpectrum(data, ionTypeAnnot) {

                    var padding="0.75rem";
                    var margin = {top: 90, right: 22, bottom: 75, left: 40},
                        margin2 = {top: 340, right: 22, bottom: 20, left: 40},
                        width = 750 - margin.left - margin.right,
                        height = 400 - margin.top - margin.bottom,
                        height2 = 400 - margin2.top - margin2.bottom;
                    var fullHeight=height + margin.top + margin.bottom,
                        fullWidth=width + margin.left + margin.right;

                    var x = d3.scale.ordinal().rangeBands([0, width], .5),
                        x2 = d3.scale.ordinal().rangeBands([0, width], .5),
                        y = d3.scale.linear().range([height, 0]),
                        y2 = d3.scale.linear().range([height2, 0]);

                    var xAxis = d3.svg.axis().scale(x).orient("bottom")
                            .tickFormat(function (d) {
                                return Math.ceil(d);
                            }),
                        xAxis2 = d3.svg.axis().scale(x2).orient("bottom").tickValues([]),
                        yAxis = d3.svg.axis().scale(y).orient("left");

                    x.domain(data.map(function(d){ return d.mz}));
                    y.domain([0, d3.max(data, function(d) { return d.perci;})]);
                    x2.domain(x.domain());
                    y2.domain(y.domain());

                    var brush = d3.svg.brush()
                        .x(x2)
                        .on("brush", brushed);

                    var svg = d3.select(element[0]).append("svg")
                        .attr("width","100%")
                        .attr("height", height + margin.top + margin.bottom)
                        //.style("padding", padding)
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
                        .attr("y", -10)
                        .attr("x", -30 )
                        //.style("text-anchor", "end")
                        .text("Intensity (%)");


                    enter(data);
                    updateScale(data);

                    var subBars = context.selectAll('.subBar')
                        .data(data);

                    subBars.enter().append("rect")
                        .classed('subBar', true)
                        .attr(
                            {
                                height: function (d)
                                {
                                    return height2 - y2(d.perci);
                                },
                                width: function(d){ return 2},
                                x: function(d) {

                                    return x2(d.mz);
                                },
                                y: function(d)
                                {
                                    return y2(d.perci)
                                }
                            });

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
                        var updatedData;

                        if(brush.extent()[0] != brush.extent()[1])
                        {
                            updatedData = data.filter(function(d){
                                return (brush.extent()[0] <= x2(d.mz)) && (x2(d.mz) <= brush.extent()[1]);
                            });

                        } else {
                            updatedData=data;
                        }

                        update(updatedData);
                        enter(updatedData);
                        exit(updatedData);
                        updateScale(updatedData);
                        //put here some scope or whatever a var that updates the data
                        scope.data=updatedData;
                        scope.$apply();

                    }

                    function updateScale(data)
                    {

                        var tickScale = d3.scale.pow().range([data.length / 10, 0]).domain([data.length, 0]).exponent(.5);

                        var brushValue = brush.extent()[1] - brush.extent()[0];
                        if(brushValue === 0){
                            brushValue = width;
                        }

                        var tickValueMultiplier = Math.ceil(Math.abs(tickScale(brushValue)));
                        var filteredTickValues = data.filter(function(d, i){return i % tickValueMultiplier === 0}).map(function(d){ return d.mz});

                        focus.select(".x.axis").call(xAxis.tickValues(filteredTickValues));
                        focus.select(".y.axis").call(yAxis);
                    }

                    function update(data)
                    {
                        x.domain(data.map(function(d){ return d.mz}));
                        y.domain([0, d3.max(data, function(d) { return d.perci;})]);

                        var bars =  focus.selectAll('.bar')
                            .data(data);
                        bars.attr(
                            {
                                height: function (d, i)
                                {
                                    return height - y(d.perci);
                                },

                                width: function(d){
                                    return 2;
                                },
                                x: function(d) {

                                    return x(d.mz);
                                },
                                y: function(d)
                                {
                                    return y(d.perci);
                                }
                            }).style("fill",function (d) {return d.hasAnnot ? "steelblue" : "black"});


                        focus.selectAll('.barLabelGroup').data(data)
                            .selectAll('.barLabel')
                            .data(function (d) {
                                return d.spectraAnnot;
                            })
                            .attr('x', function (d,i,j) {
                                return x(data[j].mz)-17;
                            })
                            .attr('y', function (d,i,j) {
                                return y(data[j].perci)-3-(i*15);

                            })
                            .text(function (d,i,j) {
                                if (y(data[j].perci) < 175) {
                                    if(ionTypeAnnot){
                                        return d.ionAnnot;
                                    }else{
                                        return d.condensedSeqAnnot;
                                    }
                                } else {return "";}
                            })
                            .on('mouseover',function (d,i,j) {
                                if(i!=0){
                                    d3.select(this).style("font-weight","bold");
                                    if(data[j].hasAnnot){
                                        if(i<=data[j].spectraAnnot.length-1){
                                            HighlightService.highlightMol(data[j].annot[i-1]);
                                        }
                                    }
                                }
                            })
                            .on('mouseleave',function () {
                                d3.select(this).style("font-weight",100);
                                HighlightService.removeHighlight();
                            });

                    }

                    function exit(data)
                    {
                        focus.selectAll('.bar').data(data).exit().remove();
                        var barlabG=focus.selectAll('.barLabelGroup').data(data);
                        barlabG.selectAll('.barLabel').data(function (d) {
                            return d.spectraAnnot;
                        }).exit().remove();
                        barlabG.exit().remove();
                    }

                    function enter(data)
                    {
                        x.domain(data.map(function(d){ return d.mz}));
                        y.domain([0, d3.max(data, function(d) { return d.perci;})]);

                        var bars =  focus.selectAll('.bar')
                            .data(data);
                        bars.enter().append("rect")
                            .classed('bar', true)
                            .attr(
                                {
                                    height: function (d, i)
                                    {
                                        return height - y(d.perci);
                                    },
                                    width: function(d){
                                        return 2;
                                    },
                                    x: function(d) {

                                        return x(d.mz);
                                    },
                                    y: function(d)
                                    {
                                        return y(d.perci)
                                    },
                                    mz: function(d){

                                        return d.mz;
                                    }
                                })
                            .style("fill",function (d) {return d.hasAnnot ? "steelblue" : "black"});


                        var barlabG=focus.selectAll('.barLabelGroup').data(data).enter().append("g").classed('barLabelGroup', true);
                        barlabG.selectAll('.barLabel')
                            .data(function (d) {
                                return d.spectraAnnot;
                            }).enter()
                            .append("text")
                            .classed('barLabel', true)
                            .attr('x', function (d,i,j) {
                                return x(data[j].mz)-17;
                            })
                            .attr('y', function (d,i,j) {
                                return y(data[j].perci)-3-(i*15);
                            })
                            .text(function (d,i,j) {
                                if (y(data[j].perci) < 175) {
                                    if(ionTypeAnnot){
                                        return d.ionAnnot;
                                    }else{
                                        return d.condensedSeqAnnot;
                                    }
                                }else{return "";}
                            })
                            .on('mouseover',function (d,i,j) {
                                if(i!=0){
                                    d3.select(this).style("font-weight","bold");
                                    if(data[j].hasAnnot){

                                        if(i<=data[j].spectraAnnot.length-1){
                                            HighlightService.highlightMol(data[j].annot[i-1]);
                                        }
                                    }
                                }
                            })
                            .on('mouseleave',function () {
                                d3.select(this).style("font-weight",100);
                                HighlightService.removeHighlight();
                            });

                    }
                }

            }
        };
    }
})();
