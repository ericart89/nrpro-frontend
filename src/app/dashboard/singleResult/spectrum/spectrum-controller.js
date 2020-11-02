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

                //this could be put everything in a single object called settings
                $scope.data=resp.data;
                $scope.isNewView=true;
                $scope.ionTypeAnnot=true;
                $scope.annotFilter=undefined;
                $scope.mzDiffUnit="0";

                function toUnicode(annot) {
                    var UCEnum = {
                        "(A)":"ₐ",//\u2090
                        "(E)":"ₑ",//\u2091",
                        "(G)":"₉"//\u2089"
                    };
                    var unicode= annot.replace(/\((.)\)/g,function($0) { return UCEnum[$0] });
                    return unicode.toLowerCase();
                }


                var peaksData = resp.data.consensusSpectrum;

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
                    if(d.annotations !== undefined && d.annotations.length !== 0){
                        d.annotations.forEach(function(d){
                            var charge=d.charge;
                            var tMz=+d.theoreticalMz;
                            var nl=d.neutralLosses;
                            var massDifference=d.massDifference;
                            var fragLabels=[];
                            var monLabels=[];
                            var mzDifferences=[];
                            d.monomerNodeIdxs.forEach(function(idx){
                                fragLabels.push("f"+idx);
                            });
                            var a =d.annotation;

                            a.monomerIdxs.forEach(function (d) {
                                if(d!=0){
                                    monLabels.push("m"+d);
                                }
                            });

                            if(a.ionAnnot!=null){
                                a.ionAnnot=toUnicode(a.ionAnnot);
                                if(nl){
                                    var nlChargeAnnot=nl+"("+charge+")";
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
                                    nl="-";
                                }

                            }

                            if(massDifference==null){
                                mzDifferences.push(((tMz-expMz)/tMz)* Math.pow(10,6));
                                mzDifferences.push(tMz-expMz);
                            }else{
                                mzDifferences=massDifference;
                            }

                            annot.push({
                                charge:charge,
                                composition:d.composition.replace(/(\d+)/g,"<sub>"+"$1"+"</sub>"),
                                mass:d.theoreticalMass,
                                mzdiff:mzDifferences,
                                annot:a,
                                fragLabels:fragLabels,
                                monLabels:monLabels,
                                nl:nl,//d.fragmentAnnotation.neutralLoss
                            });
                        });

                    }else{
                        hasAnnot=false;
                        annot.push({
                            charge:0,
                            composition:"-",
                            mass:0,
                            mzdiff:[0,0],
                            annot:{ionAnnot:"-",full:"-"},
                            fragLabels:[],
                            monLabels:[],
                            nl:"-"
                        });
                    }

                    peaks.push({
                        mz: d.mz,
                        i: d.i,
                        isIsotope:d.isIsotope,
                        perci: (+d.i) / (maxI / 100),
                        annot:annot,
                        spectraAnnot:spectraAnnot,
                        hasAnnot:hasAnnot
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
                            composition:"-",
                            mass:0,
                            mzdiff:[0,0],
                            annot:{ionAnnot:"-",full:"-"},
                            fragLabels:[],
                            monLabels:[],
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


