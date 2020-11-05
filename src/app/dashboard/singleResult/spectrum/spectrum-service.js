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
                url: ("https://web.expasy.org/nrpro-webapp/webapi/Spectrum/"+spectraId)
                //http://localhost:8080/nrpro_webapp_war/webapi/Spectrum/
                //https://web.expasy.org/nrpro-webapp/webapi/Spectrum/
                //http://jerry.sib.swiss:8080/nrpro-webapp/webapi/Spectrum/
            });

        };
        service.submitEdition= function (spectraId,editedData) {
            return $http({
                method: "POST",
                url: ("https://web.expasy.org/nrpro-webapp/webapi/Spectrum/"+spectraId),
                //http://localhost:8080/nrpro_webapp_war/webapi/Spectrum/
                //https://web.expasy.org/nrpro-webapp/webapi/Spectrum/
                //http://jerry.sib.swiss:8080/nrpro-webapp/webapi/Spectrum/
                data: JSON.stringify(editedData),
                headers: {'Content-Type': 'application/json'}
            });
        };
        return service;
    }


})();
