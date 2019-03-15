/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';

    var app=angular.module('dashboard');

    app.directive('molecule', function () {
        return{
            restrict:'E',
            scope: { data: '='},
            link:  function (scope, element) {

                    var data=scope.data;
                    var color = d3.scale.category10();
                    /*
                     var margin = {top: -5, right: 0, bottom: -5, left: 0};
                     var width = 700- margin.left - margin.right,//960
                         height = 450- margin.top - margin.bottom;//500
             */
                    var width = "100%";
                    var height = "100%";//500

                    var zoom = d3.behavior.zoom()
                        .scaleExtent([0.5, 10])
                        .on("zoom", zoomed);

                    var svg = d3.select(element[0]).append("svg")
                        .attr("width", width)
                        .attr("height", height)
                        .append("g")
                        .attr("transform", "translate(5%,5%)")
                        .call(zoom);

                    var rect = svg.append("rect")
                        .attr("width", width)
                        .attr("height", height)
                        .style("fill", "none")
                        .style("pointer-events", "all");

                    var container = svg.append("g");

                    var force = d3.layout.force()//add charge???
                        .size([width + "5%" , height + "5%" ]);

                    var drag = force.drag()
                        .on("dragstart", dragstarted);

                    var graph=data.nrproCompound.atomicGraph;

                    var atomsMap = new Map();
                    graph.atoms.forEach( function(d,i) {
                        atomsMap.set(d.cdk_idx,i);
                    });

                    var clientWidth=  element[0].parentNode.clientWidth;
                    var clientHeight =element[0].parentNode.clientHeight;

                    var centerCoordinateX=clientWidth/2;
                    var centerCoordinateY=clientHeight/2;

                    var nodes = graph.atoms.map(function(d){
                        return {
                            'index' : d.cdk_idx,
                            'name':d.name,
                            'x' : (d.x*10)+centerCoordinateX,
                            'y' : (d.y*10)+centerCoordinateY,
                            'fixed': true,
                            'res':d.residueIdx,
                            'monName':d.monName,
                            'labelRes': "NA"
                        }

                    });

                    var xMed = d3.median(nodes, function(d) { return d.x; });
                    var yMed = d3.median(nodes, function(d) { return d.y; });

                    var groups = d3.nest().key(function(d) { return d.res; }).entries(nodes);

                    groups.forEach(function (d) {
                        var monomerPoints=[];

                        d.values.forEach(function (d) {
                            var point=(Math.abs(xMed-d.x))+(Math.abs(yMed-d.y));
                            monomerPoints.push(point);
                        });

                        var selectedNode=d.values[monomerPoints.indexOf(d3.max(monomerPoints))];
                        selectedNode.labelRes = xMed - selectedNode.x > 0 ? "end" : "start";
                    });

                    var groupPath = function(d) {
                        return "M" +
                            d3.geom.hull(d.values.map(function(i) { return [i.x, i.y]; }))
                                .join("L")
                            + "Z";
                    };

                    var links = graph.bonds.map(function(d){
                        return {
                            'source': parseInt(atomsMap.get(d.atoms[0])),
                            'target': parseInt(atomsMap.get(d.atoms[1])),
                            'arity':d.bondType
                        }
                    });

                    force
                        .nodes(nodes)
                        .links(links)
                        .on("tick", tick)
                        .start();

                    var link = container.selectAll(".link")
                        .data(links).enter().append("g")
                        .attr("class", "link");

                    link.append("line")
                        .style("stroke-width", function(d) {
                            return d.arity * 2 - 1 + "px";
                        });

                    link.filter(function(d) { return d.arity > 1; }).append("line")
                        .attr("class", "separator");

                    var node = container.selectAll(".node")
                        .data(nodes)
                        .enter().append("g")
                        .attr("class", function (d) {
                            return "node "+d.monName+d.res
                        })
                        .call(drag);

                    node.append("circle")
                        .attr("r", 4)//6/4
                        .style("fill", function(d) {return "#FFFFFF";});//"return color(d.res)#E1ECFF //#FFFFFF
                    //.style("fill", function(d) {return "#797979";})
                    //.style("opacity", .6);

                    node.append("text")
                        .attr("dy", ".35em")
                        .attr("text-anchor", "middle")
                        .text(function(d) { return d.name; })
                        .style("fill",function(d) {
                            return color(d.res)
                        });

                    node.filter(function(d){ return d.labelRes !="NA"; }).append("text")
                        .attr("dx", function (d) {
                            return d.labelRes == "end" ? "-10px" : "10px";
                        })
                        .attr("dy", ".35em")
                        .style("font-size","10px")
                        .attr("text-anchor", function (d) { return d.labelRes;})
                        .style("fill", function(d) {
                            return color(d.res)
                        })
                        .text(function(d) { return d.monName; });

                    container.style("opacity", 1e-6)
                        .transition()
                        .duration(1000)
                        .style("opacity", 1);

                    function tick() {
                        link.selectAll("line")
                            .attr("x1", function(d) { return d.source.x; })
                            .attr("y1", function(d) { return d.source.y; })
                            .attr("x2", function(d) { return d.target.x; })
                            .attr("y2", function(d) { return d.target.y; });

                        node.attr("transform", function(d) { return "translate(" + d.x + "," + d.y + ")"; });


                    }


                    function dragstarted(d) {
                        d3.event.sourceEvent.stopPropagation();
                        d3.select(this).classed("dragging", true);
                    }
                    /*
                                    function zoomed() {
                                        container.attr("transform", "translate(" + d3.event.translate + ")scale(" + d3.event.scale + ")");
                                    }
                    */

                    function zoomed() {
                        container.attr("transform",
                            "translate(" + zoom.translate() + ")" +
                            "scale(" + zoom.scale() + ")"
                        );
                    }

                    function interpolateZoom (translate, scale) {
                        var self = this;
                        return d3.transition().duration(350).tween("zoom", function () {
                            var iTranslate = d3.interpolate(zoom.translate(), translate),
                                iScale = d3.interpolate(zoom.scale(), scale);
                            return function (t) {
                                zoom
                                    .scale(iScale(t))
                                    .translate(iTranslate(t));
                                zoomed();
                            };
                        });
                    }

                    function zoomClick() {
                        var clicked = d3.event.target,
                            direction = 1,
                            factor = 0.2,
                            target_zoom = 1,
                            center = [centerCoordinateX, centerCoordinateY],
                            extent = zoom.scaleExtent(),
                            translate = zoom.translate(),
                            translate0 = [],
                            l = [],
                            view = {x: translate[0], y: translate[1], k: zoom.scale()};

                        d3.event.preventDefault();
                        direction = (this.id === 'zoom_in') ? 1 : -1;
                        target_zoom = zoom.scale() * (1 + factor * direction);

                        if (target_zoom < extent[0] || target_zoom > extent[1]) { return false; }

                        translate0 = [(center[0] - view.x) / view.k, (center[1] - view.y) / view.k];
                        view.k = target_zoom;
                        l = [translate0[0] * view.k + view.x, translate0[1] * view.k + view.y];

                        view.x += center[0] - l[0];
                        view.y += center[1] - l[1];

                        interpolateZoom([view.x, view.y], view.k);
                    }


                    d3.selectAll('.btn-zoom').on('click', zoomClick);



            }
        }
    });

})();