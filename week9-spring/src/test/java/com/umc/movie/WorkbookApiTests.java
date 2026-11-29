package com.umc.movie;

import com.umc.movie.entity.Favorite;
import com.umc.movie.entity.Member;
import com.umc.movie.repository.FavoriteRepository;
import com.umc.movie.repository.MemberRepository;
import com.umc.movie.util.JwtUtil;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.transaction.annotation.Transactional;

import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ActiveProfiles("test")
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class WorkbookApiTests {
    @Autowired MockMvc mvc;
    @Autowired MemberRepository members;
    @Autowired FavoriteRepository favorites;
    @Autowired JwtUtil jwt;

    private Member member;
    private String authorization;

    @BeforeEach
    void setUp() {
        member = members.save(new Member("workbook@example.com", "unused", "워크북"));
        authorization = "Bearer " + jwt.createAccessToken(member.getMemberId(), member.getEmail());
    }

    @Test
    void ratingWithoutTokenReturns401() throws Exception {
        mvc.perform(jsonPost("/ratings", "{\"movieId\":550,\"score\":5}"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("AUTH401_2"));
    }

    @Test
    void ratingWithTokenReturns201AndSavedMovie() throws Exception {
        mvc.perform(jsonPost("/ratings", "{\"movieId\":550,\"score\":5}")
                        .header(HttpHeaders.AUTHORIZATION, authorization))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.code").value("COMMON201"))
                .andExpect(jsonPath("$.result.movieId").value(550));
        mvc.perform(get("/members/{memberId}/ratings", member.getMemberId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].movieId").value(550));
    }

    @Test
    void favoriteWithoutTokenReturns401() throws Exception {
        mvc.perform(jsonPost("/favorites", "{\"movieId\":550}"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("AUTH401_2"));
    }

    @Test
    void favoriteWithTokenReturns201() throws Exception {
        mvc.perform(jsonPost("/favorites", "{\"movieId\":550}")
                        .header(HttpHeaders.AUTHORIZATION, authorization))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.result.movieId").value(550));
    }

    @Test
    void duplicateFavoriteReturns409() throws Exception {
        favorites.save(Favorite.builder().member(member).movieId(550L).build());
        mvc.perform(jsonPost("/favorites", "{\"movieId\":550}")
                        .header(HttpHeaders.AUTHORIZATION, authorization))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.code").value("FAVORITE409_1"));
    }

    @Test
    void movieOutsideFavoritesReturnsFalse() throws Exception {
        mvc.perform(get("/favorites/550").header(HttpHeaders.AUTHORIZATION, authorization))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.isFavorite").value(false));
    }

    @Test
    void swaggerIsPublicAndOnlyProtectedOperationsDeclareBearerAuth() throws Exception {
        mvc.perform(get("/swagger-ui/index.html")).andExpect(status().isOk());
        mvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.components.securitySchemes.bearerAuth.scheme").value("bearer"))
                .andExpect(jsonPath("$.paths['/auth/login'].post.security").doesNotExist())
                .andExpect(jsonPath("$.paths['/members'].post.security").doesNotExist())
                .andExpect(jsonPath("$.paths['/members/{memberId}/ratings'].get.security").doesNotExist())
                .andExpect(jsonPath("$.paths['/ratings'].post.security[0].bearerAuth").isArray())
                .andExpect(jsonPath("$.paths['/ratings'].post.parameters").doesNotExist())
                .andExpect(jsonPath("$.paths['/favorites'].post.responses['409'].description",
                        containsString("FAVORITE409_1")));
    }

    private MockHttpServletRequestBuilder jsonPost(String path, String body) {
        return post(path).contentType(MediaType.APPLICATION_JSON).content(body);
    }
}
