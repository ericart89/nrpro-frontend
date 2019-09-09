/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard').controller('spectraController', spectraController);
    spectraController.$inject = ["$scope", "resp", "$stateParams","SingleSpectrumService"];
    function spectraController($scope, resp,$stateParams,SingleSpectrumService) {
        $scope.isLoading=true;


        SingleSpectrumService.getSingleSpectrum($stateParams.id).then(function (resp) {

                $scope.data=resp.data;
                $scope.isNewView=true;
                $scope.ionTypeAnnot=true;
                $scope.annotFilter=undefined;

                function toUnicode(annot) {
                    var UCEnum = {
                        A: "\u2090",
                        E: "\u2091",
                        T: "\u209c"
                    };
                    "K(A)".replace(/\((.)\)/g,UCEnum[RegExp.$1]);
                    var unicode= annot.replace(/\((.)\)/g,UCEnum[RegExp.$1]);
                    return unicode.toLowerCase();
                }


                var peaksData = resp.data;

                var peaks = [];

                var maxI = d3.max(peaksData.peaks, function (d) {
                    return +d.i;
                });

                peaksData.peaks.forEach(function (d) {
                    var expMz=+d.mz;
                    var annot=[];
                    var hasAnnot=true;
                    var spectraAnnot=[];
                    //spectraAnnot.push(Math.round(+d.mz * 100) / 100);
                    var mzLabel=Math.round(+d.mz * 100) / 100;
                    spectraAnnot.push({
                        ionAnnot:mzLabel.toString(),
                        condensedSeqAnnot:mzLabel.toString()
                    });
                    d.annotations.forEach(function(d){
                        if(d.fragmentAnnotation != null){
                            var charge=d.fragmentAnnotation.charge;
                            var tMz=+d.fragmentAnnotation.theoreticalMz;
                            var nl=d.fragmentAnnotation.neutralLosses;
                            var fragLabels=[];
                            var monLabels=[];

                            d.fragmentAnnotation.monomerNodeIdxs.forEach(function(idx){
                                fragLabels.push("f"+idx);
                            });
                            var a =d.fragmentAnnotation.annotation;
                            a.monomerIdxs.forEach(function (d) {
                                if(d!=0){
                                    monLabels.push("m"+d);
                                }
                            });

                            if(a.ionAnnot!=null){
                                a.ionAnnot=toUnicode(a.ionAnnot);
                                if(nl){
                                    var nlChargeAnnot="-".concat(nl)+"("+charge+")";
                                    spectraAnnot.push({
                                        ionAnnot:a.ionAnnot+nlChargeAnnot,
                                        condensedSeqAnnot:"["+a.condensed+"]"+nlChargeAnnot
                                    });
                                }else{
                                    var chargeAnnot="("+charge+")";
                                    spectraAnnot.push({
                                        ionAnnot:a.ionAnnot+chargeAnnot,
                                        condensedSeqAnnot:"["+a.condensed+"]"+chargeAnnot
                                    });
                                }

                            }
                            annot.push({
                                charge:charge,
                                mass:d.fragmentAnnotation.theoreticalMass,
                                mzdiff:((((expMz*charge)-(tMz*charge))/(tMz*charge))* Math.pow(10,6)),
                                annot:a,
                                fragLabels:fragLabels,
                                monLabels:monLabels,
                                nl:nl,//d.fragmentAnnotation.neutralLoss

                            });
                        }else{
                            hasAnnot=false;
                            annot.push({
                                charge:0,
                                mass:0,
                                mzdiff:0,
                                annot:"-",
                                fragLabels:[],
                                monLabels:[],
                                nl:"-"
                            });
                        }

                    });
                    peaks.push({
                        mz: d.mz,
                        i: d.i,
                        perci: (+d.i) / (maxI / 100),
                        annot:annot,
                        spectraAnnot:spectraAnnot,
                        hasAnnot:hasAnnot,

                    });

                });

                $scope.peaks=peaks;
                $scope.unfiltered=peaks;
                $scope.original=angular.copy($scope.peaks);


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



                $scope.isLoading=false;
            }


        );


    }



})();


