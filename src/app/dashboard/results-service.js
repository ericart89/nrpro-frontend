/**
 * Created by ericart on 01/03/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard').service('ResultsService', ResultsService);
    ResultsService.$inject = ['$http'];
    function ResultsService($http) {
        var service = this;
        service.getAnnotatedSpectra = function (requestId) {
            return $http({
                method: "GET",
                url: ("https://web.expasy.org/nrpro-webapp/webapi/Spectrum/request/"+requestId),
                //http://localhost:8080/nrpro_webapp_war/webapi/Spectrum/request/
                //https://web.expasy.org/nrpro-webapp/webapi/Spectrum/request/
                //http://jerry.sib.swiss:8080/nrpro-webapp/webapi/Spectrum/request/
            });

        };
        return service;
    }
})();
