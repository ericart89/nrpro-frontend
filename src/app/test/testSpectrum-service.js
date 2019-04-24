(function () {
    'use strict';
    angular.module('dashboard').service('TestSpectrumService', TestSpectrumService);
    TestSpectrumService.$inject = ['$http'];
    function TestSpectrumService($http) {
        var service = this;
        service.getSpectrumTest = function () {
            return $http({
                method: "GET",
                url: ("http://localhost:8080/nrpro_webapp_war/webapi/TestSpectrum")
            });

        };
        return service;
    }

})();