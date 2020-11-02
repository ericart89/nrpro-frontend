/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';

    var app=angular.module('dashboard');

    app.directive('detailsControl',detailsControl);

     function detailsControl () {
        return{
            restrict:'C',
            link:  function (scope, element) {
                element.on("click",  function () {
                    var tr=$(this).closest('tr');
                    var tdi = $(this).find("i.fa");
                    var extraAnnot=tr.siblings();

                    if(extraAnnot.is(':visible')){
                        extraAnnot.hide();
                        tr.removeClass('shown');
                        tdi.first().removeClass('fa-minus-square');
                        tdi.first().addClass('fa-plus-square');
                    }else{
                        extraAnnot.show();
                        tr.addClass('shown');
                        tdi.first().removeClass('fa-plus-square');
                        tdi.first().addClass('fa-minus-square');
                    }
                });
            }
        }
    }

    app.directive('addRow',addRow);
    addRow.$inject = ["SingleSpectrumService"];
    function addRow (SingleSpectrumService) {
        return{
            restrict:'A',
            scope:{
                data:"=",
                dtTolerance:"=",
                spectrumId:"=",
                peakIdx:"="
            },
            link:  function (scope, element) {
                element.on("click",  function () {
                    var empty = false;
                    var input = $(this).parents("tr").find('input[type="text"]');

                    input.each(function(){
                        if(!$(this).val()){
                            $(this).addClass("errorInput");//css( "border-color" ,"red");
                            empty = true;
                        } else{
                            $(this).removeClass("errorInput");
                        }
                    });

                    $(this).parents("tr").find(".error").first().focus();

                    var removeOldAnnot=false;
                    if(!empty){

                        if(scope.data.annot[0].annot.ionAnnot != input.eq(0).val()){
                            removeOldAnnot=true;
                            scope.data.annot[0].fragLabels=[];
                            scope.data.annot[0].monLabels=[];
                            scope.data.annot[0].annot.ionAnnot= input.eq(0).val();

                        }
                        scope.data.annot[0].composition= input.eq(1).val();
                        scope.data.annot[0].charge= input.eq(2).val();
                        scope.data.annot[0].mass= input.eq(3).val();
                        scope.data.annot[0].mzdiff[scope.dtTolerance]= input.eq(4).val();
                        scope.data.annot[0].annot.full= input.eq(5).val();
                        scope.data.annot[0].nl= input.eq(6).val();

                        //console.log(scope.data.annot[0]);


                        if(input.eq(0).val()!="-" || input.eq(5).val()!="-"){
                            scope.data.hasAnnot=true;
                        }

                        input.each(function(){
                            $(this).parent("td").html($(this).val());
                        });

                        $(this).parents("tr").find(".fa-check-circle, .fa-edit").toggle();
                        var editedData= {data:JSON.parse(angular.toJson(scope.data)), peakIdx:scope.peakIdx, removeOldAnnot:removeOldAnnot};
                        SingleSpectrumService.submitEdition(scope.spectrumId._id.$oid,editedData);

                    }
                });
            }
        }
    }

    app.directive('editRow',editRow);
    function editRow() {
        return{
            restrict:'A',
            link:  function (scope, element) {
                element.on("click",  function () {

                    $(this).parent().siblings().slice(3).each(function(){
                        $(this).html('<input type="text" class="form-control form-control-sm" value="' + $(this).text() + '">');
                    });
                    $(this).parents("tr").find(".fa-check-circle, .fa-edit").toggle();

                });
            }
        }
    }

    app.directive('nrproModal',nrproModal);
    function nrproModal () {
        return{
            restrict:'EA',
            scope:{
                callback:"&",
                message:"@"
            },
            templateUrl: 'app/dashboard/singleResult/spectrum/modal-template.html'
        }
    }

    app.directive("hlFrag",hlFrag);
    hlFrag.$inject = ["HighlightService"];
    function hlFrag (HighlightService) {

        return{
            restrict:'EA',
            scope:{
                targets:"="
            },

            link:  function (scope, element) {
                element.on("mouseover",  function () {
                    HighlightService.highlightMol(scope.targets);
                }).on("mouseleave",  function () {
                    HighlightService.removeHighlight();
                });
            }
        }
    }

})();
