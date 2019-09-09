/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard').service('HighlightService',HighlightService);

    function HighlightService() {
        var service = this;
        service.highlightMol=function (targets) {
            $("molecule").find(".node").each(function(){
                var node=$(this);
                targets.fragLabels.forEach(function(d) {
                    if(node.hasClass(d)){
                        node.find("text").addClass("hlregion");
                        return false;
                    }
                });
            });

            $("molecule").find(".label").each(function(){
                var node=$(this);
                targets.monLabels.forEach(function(d) {
                    if(node.hasClass(d)){
                        var spans=node.find("tspan");
                        spans.eq(0).addClass("hllabel0");
                        spans.eq(1).addClass("hllabel1");
                        spans.eq(2).addClass("hllabel2");
                        return false;
                    }
                });
            });


        };
        service.removeHighlight=function () {
            $("molecule").find(".node text").removeClass("hlregion");
            $("molecule").find(".label tspan").removeClass("hllabel0 hllabel1 hllabel2");
        };

    }


})();
