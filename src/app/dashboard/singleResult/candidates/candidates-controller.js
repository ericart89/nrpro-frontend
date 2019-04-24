/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';

    angular.module('dashboard').controller('candidatesController', candidatesController);
    candidatesController.$inject = ["$scope","$stateParams"];
    function candidatesController($scope,$stateParams) {
        $scope.currentFile=$stateParams.file;
    }
})();