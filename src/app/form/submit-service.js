/**
 * Created by ericart on 01/03/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard').service('SpectrumService', SpectrumService);
    SpectrumService.$inject = ['$http','$state'];
    function SpectrumService($http,$state) {
        var service = this;
        service.getAnnotatedSpectra = function (formData) {
            $http({
                method: "POST",
                url: ("http://localhost:8080/nrpro_webapp_war/webapi/Spectrum"),
                data: formData,
                transformRequest: angular.identity,
                headers: {'Content-Type': undefined},

            }).then(function(response) {
                $state.go('results',{requestId:response.data.requestId});//can give parameters too
            });
        };
    }
})();