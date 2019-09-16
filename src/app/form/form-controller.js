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
        $scope.spectra={
            file:"g",
            tolerance:0.1,
            useDecoy:false,
            dissociationTech:"CID",
            neutrallosses:{
                h2o: true,
                nh3: true,
                co:true,
                c2h4:false
            },

        };
        $scope.sendFile = function(){
            $scope.isLoading=true;
            var fd=MultiPartForm.createMultiPartForm($scope.spectra);
            SpectrumService.getAnnotatedSpectra(fd,$scope);
        }
    }
})();
