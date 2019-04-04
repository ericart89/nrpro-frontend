(function () {
    'use strict';
    var app=angular.module('dashboard', ['ngRoute']);

   app.config(function($routeProvider) {
            $routeProvider

                .when('/', {
                    templateUrl: 'dashboard/form.html',
                    controller:"formController"
                })
                .when('/results', {
                    templateUrl : 'dashboard/dashboard.html',
                    controller:"dashboardController",
                    resolve:{
                        resp: function(SpectrumService){
                            return SpectrumService.getAnnotatedSpectra();
                        }
                            /*resp: function(TestSpectrumService){
                               return TestSpectrumService.getSpectrumTest();}  }*/
                    }
                })
                .otherwise({ redirectTo: '/' });
   });

   app.controller('dashboardController', ["$scope", "resp", function dashboardController($scope, resp){
       console.log("iihih");
       console.log(resp);

       $scope.annotFilter=undefined;

       $scope.data=resp.data;
       var peaksData = resp.data;
       var peaks = [];

        var maxI = d3.max(peaksData.peaks, function (d) {
            return +d.i;
        });
        peaksData.peaks.forEach(function (d) {
            var expMz=+d.mz;
            var annot=[];
            var hasAnnot=true;

            d.annotations.forEach(function(d){
                if(d.fragmentAnnotation != null){
                    var charge=d.fragmentAnnotation.charge;
                    var tMz=+d.fragmentAnnotation.theoreticalMz;
                    var fragLabels=[];

                    d.fragmentAnnotation.nrpFragment.allMonomerNode.forEach(function(f){
                        fragLabels.push("f"+f.index);
                    });
                    var a=d.fragmentAnnotation.nrpFragment.annotation.replace(/(\d)/g,"<sub>"+"$1"+"</sub>");

                    annot.push({
                        charge:charge,
                        mass:d.fragmentAnnotation.theoreticalMass,
                        mzdiff:((((expMz*charge)-(tMz*charge))/(tMz*charge))* Math.pow(10,6)),
                        annot:a,
                        fragLabels:fragLabels,
                        nl:"-"//d.fragmentAnnotation.neutralLoss
                    });

                }else{
                    hasAnnot=false;
                    annot.push({
                        charge:0,
                        mass:0,
                        mzdiff:0,
                        annot:"-",
                        fragLabels:[],
                        nl:"-"
                    });
                }
            });

            peaks.push({
                mz: d.mz,
                i: d.i,
                perci: (+d.i) / (maxI / 100),
                annot:annot,
                hasAnnot:hasAnnot

            });

        });

        $scope.peaks=peaks;
        $scope.unfiltered=peaks;
        $scope.original=angular.copy($scope.peaks);

        $scope.logo="images\\logo.png";
        var toggled=false;
        $scope.changeImg= function() {
           toggled = !toggled;
           if(toggled){
               $scope.logo="images\\shortLogo.png";
           }else{
               $scope.logo="images\\logo.png";
           }
        };

        $scope.sortColumn='mz';
        $scope.reverseSort=false;

        $scope.sortData= function(column) {
           $scope.reverseSort=($scope.sortColumn==column) ? !$scope.reverseSort : false;
           $scope.sortColumn=column;
        };
        $scope.getSortClass= function(column) {
           if($scope.sortColumn==column){
              return  $scope.reverseSort ? 'sort_desc' : 'sort_asc';
           }
           return 'sortable';
        };
        $scope.downloadCsv= function() {
           $('#dataTable').tableExport({type:'csv'});
        };
        // CSV format
        $scope.downloadExcel= function() {
           $('#dataTable').tableExport({type:'excel'});
        };
        $scope.downloadJson= function() {
           $('#dataTable').tableExport({type:'json'});
        };

        $scope.removeAnnot= function() {
           $scope.peaks.forEach(function(d){
               d.annot=[{
                   charge:0,
                   mass:0,
                   mzdiff:0,
                   annot:"-",
                   nl:"-"
               }];
               d.hasAnnot=false;
           });
       };


        $scope.refresh= function() {
           $scope.peaks=$scope.unfiltered;//remove this if you don't want to update when spectra has zoom
           $scope.sortColumn='mz';
           $scope.reverseSort=false;
           $scope.annotFilter=undefined;

        };
       $scope.reset= function() {
           $scope.peaks=angular.copy($scope.original);
           $scope.unfiltered=$scope.peaks;
           $scope.refresh();
       };
       $scope.reset= function() {
           $scope.peaks=angular.copy($scope.original);
           $scope.unfiltered=$scope.peaks;
           $scope.refresh();
       };


       // Toggle the side navigation
       $("#sidebarToggle, #sidebarToggleTop").on('click', function(e) {
           $("body").toggleClass("sidebar-toggled");
           $(".sidebar").toggleClass("toggled");
           if ($(".sidebar").hasClass("toggled")) {
               $('.sidebar .collapse').collapse('hide');
           };
       });

       // Close any open menu accordions when window is resized below 768px
       $(window).resize(function() {
           if ($(window).width() < 768) {
               $('.sidebar .collapse').collapse('hide');
           };
       });


   }]);
    app.filter('safeHtml', ["$sce", function safeHtml ($sce) {
        return function (val) {
            return $sce.trustAsHtml(val);
        };
    }]);


})();