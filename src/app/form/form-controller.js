/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard').controller('formController', formController);
    formController.$inject = ["$scope",'MultiPartForm','SpectrumService'];
    function formController($scope,MultiPartForm,SpectrumService) {
        $scope.isLoading=false;
        $scope.serverError=false;
        $scope.protonAdducts=[
            {label:"M+H", value:"H"},
            {label:"M+2H", value:"2H"},
            {label:"M+Na", value:"Na"},
            {label:"M+K", value:"K"}
        ];
        $scope.spectra={
            file: "g",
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
            $scope.isLoading=true;
            var fd=MultiPartForm.createMultiPartForm($scope.spectra,$scope.spectra.isExample);
            SpectrumService.getAnnotatedSpectra(fd,$scope);
        };

        $scope.loadExample= function() {

            $scope.spectra={
                file: "g",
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
