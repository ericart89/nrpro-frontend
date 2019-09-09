(function () {
    'use strict';
    var app=angular.module('dashboard');

    app.service('SingleSpectrumService', SingleSpectrumService);
    SingleSpectrumService.$inject = ['$http'];
    function SingleSpectrumService($http) {
        var service = this;
        service.getSingleSpectrum= function (spectraId) {
            return $http({
                method: "GET",
                url: ("http://localhost:8080/nrpro_webapp_war/webapi/Spectrum/"+spectraId)
            });

        };
        return service;
    }


})();
