/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard').controller('formController', formController);
    formController.$inject = ["$scope",'MultiPartForm','SpectrumService'];
    function formController($scope,MultiPartForm,SpectrumService) {
        $scope.isFirstInputValid=true;
        $scope.isSecondInputValid=true;
        $scope.isLoading=false;
        $scope.serverError=false;
        $scope.protonAdducts=[
            {label:"M+H", value:"H"},
            //{label:"M+2H", value:"2H"},
            {label:"M+Na", value:"Na"},
            {label:"M+K", value:"K"}
        ];
        $scope.spectra={
            file: "g",
            chargeState:"0",
            parentTolerance:0.02,
            parentMassUnit:"DA",
            tolerance:0.01,
            msmsMassUnit:"DA",
            deisotoping:false,
            useDecoy:false,
            hasZCions:false,
            protonAdduct:$scope.protonAdducts[0].value,
            neutrallosses:{
                h2o: true,
                nh3: true,
                c2h4:false
            },
            adducts:{
                h2o: false,
                nh3:false,
                co:false,
                nh:false,
                ch3:false
            },
            isExample:false
        };



        $scope.sendFile = function(){
            $scope.serverError=false;
            $scope.isLoading=false;
            $scope.isFirstInputValid=true;
            $scope.isSecondInputValid=true;
            if($scope.spectra.parentTolerance!=null && $scope.spectra.parentTolerance!=""){
                if($scope.spectra.parentMassUnit=="DA"){
                    if($scope.spectra.parentTolerance<0 || $scope.spectra.parentTolerance>1){
                        $scope.isFirstInputValid=false;
                    }
                }else if ($scope.spectra.parentMassUnit=="PPM"){
                    if($scope.spectra.parentTolerance<0 || $scope.spectra.parentTolerance>50){
                        $scope.isFirstInputValid=false;
                    }
                }
            }else{
                $scope.isFirstInputValid=false;
            }

            if($scope.spectra.tolerance!=null && $scope.spectra.tolerance!=""){
                if($scope.spectra.msmsMassUnit=="DA"){
                    if($scope.spectra.tolerance<0 || $scope.spectra.tolerance>1){
                        $scope.isSecondInputValid=false;
                    }
                }else if ($scope.spectra.msmsMassUnit=="PPM"){
                    if($scope.spectra.tolerance<0 || $scope.spectra.tolerance>50){
                        $scope.isSecondInputValid=false;
                    }
                }
            }else{
                $scope.isSecondInputValid=false;
            }

            if($scope.isFirstInputValid  &&  $scope.isSecondInputValid){
                $scope.isLoading=true;
                var fd=MultiPartForm.createMultiPartForm($scope.spectra,$scope.spectra.isExample);
                SpectrumService.getAnnotatedSpectra(fd,$scope);
            }

        };

        $scope.loadExample= function() {
            $scope.serverError=false;
            $scope.spectra={
                file: "g",
                chargeState:"0",
                parentTolerance:0.05,
                parentMassUnit:"DA",
                tolerance:0.02,
                msmsMassUnit:"DA",
                deisotoping:true,
                useDecoy:true,
                hasZCions:false,
                protonAdduct:$scope.protonAdducts[0].value,
                neutrallosses:{
                    h2o: true,
                    nh3: true,
                    c2h4:false
                },
                adducts:{
                    h2o: true,
                    nh3:false,
                    co:false,
                    nh:false,
                    ch3:false
                },
                isExample:true
            };
        };

    }
})();
