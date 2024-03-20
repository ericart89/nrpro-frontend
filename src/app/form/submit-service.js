/**
 * Created by ericart on 01/03/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard').service('SpectrumService', SpectrumService);
    SpectrumService.$inject = ['$http','$state'];
    function SpectrumService($http,$state) {
        var service = this;
        service.getAnnotatedSpectra = function (formData,$scope) {

            $http({
                method: "POST",
                url: ("http://localhost:8080/nrpro-backend/webapi/Spectrum"),
                //http://localhost:8080/nrpro_webapp_war/webapi/Spectrum
                //https://web.expasy.org/nrpro-webapp/webapi/Spectrum
                //http://jerry.sib.swiss:8080/nrpro-webapp/webapi/Spectrum
                data: formData,
                transformRequest: angular.identity,
                headers: {'Content-Type': undefined},

            }).then(function(response) {
                $state.go('results',{requestId:response.data.requestId});//can give parameters too
            },function errorCallback(response) {
                console.log($scope)
                $scope.isLoading=false;
                $scope.serverError=true;
                if(response.data==null){
                    console.log("There was an error with the server");
                    $scope.messagetoshow="Sorry... it seems that the server is not responding. Try it later."
                }else{
                    $scope.messagetoshow=response.data.error;
                }



            });

        };
    }
})();

