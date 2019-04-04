/**
 * Created by ericart on 01/03/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard').service('SpectrumService', SpectrumService);
    SpectrumService.$inject = ['$http','MultiPartForm'];
    function SpectrumService($http,MultiPartForm) {

        var service = this;
        service.getAnnotatedSpectra = function () {
            var response = $http({
                method: "POST",
                url: ("http://localhost:8080/webapi/Spectrum"),
                data: MultiPartForm.getFormData(),
                transformRequest: angular.identity,
                headers: {'Content-Type': undefined}
            });
            return response;
        };
    }
})();